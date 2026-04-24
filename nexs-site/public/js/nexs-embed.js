var NEXS;

(function () {
	var thisScript = document.currentScript || (function () {
		// fallback for IE
		var scripts = document.getElementsByTagName('script');
		return scripts[scripts.length - 1];
	})();

	var appUrl = thisScript.dataset.nexsAppUrl;

	var isPreview = window.location.pathname.split("/").pop() == "preview";

	var isPublic = window.location.pathname.split("/").pop() == "public";

	try {
		// isPublic can be explicitly overridden in the script tag
		isPublic = thisScript.dataset.nexsPublicView;
	} catch { }

	if (typeof NEXS === "undefined") {
		NEXS = {};
		NEXS.busy_delay = 250;	// milliseconds to wait after cell map is updated
	}
	if (typeof NEXS._private === "undefined") {
		NEXS._private = {};
	}
	if (typeof NEXS._private.initialized === "undefined") {

		NEXS._private.initialized = true;

		// load the nexs_util.js script
		let scriptPathArray = thisScript.src.split("/");
		scriptPathArray[scriptPathArray.length - 1] = "nexs_util.js";
		let utilScript = document.createElement("script");
		utilScript.src = scriptPathArray.join("/");
		document.getElementsByTagName("body")[0].appendChild(utilScript);

		// create the HTML collections for the declarative API
		NEXS._private.outputList = {
			raw: document.getElementsByClassName("nexs__output_raw"),
			formatted: document.getElementsByClassName("nexs__output_formatted"),
			input: document.getElementsByClassName("nexs__input")
		};

		NEXS._private.viewSelectList = document.getElementsByClassName("nexs__viewselect");

		NEXS._private.consoleLog = function (msg) {
			if (NEXS.loggingEnabled === true) {
				console.log(msg);
			}
		};

		NEXS._private.sendClientMessage = function (index, data) {
			if (index >= 0 && index < NEXS.appCount) {
				let iframe = document.getElementById(NEXS._private.appList[index].app.iframeId);
				iframe.contentWindow.postMessage(
					JSON.stringify(data),
					iframe.src.split("/").slice(0, 3).join("/"));
			}
		};

		NEXS._private.resizeTimeout = null;

		NEXS.appCount = 0;

		NEXS._private.activateApp = function (appUrl, scriptId) {
			var parentScript = document.getElementById(scriptId);
			var iframeDiv = document.createElement("div");
			var iframe = document.createElement("iframe");

			iframeDiv.className = "nexs nexs__container";
			iframeDiv.style.paddingTop = "100%";
			iframeDiv.style.position = "relative";
			iframeDiv.style.width = "100%";

			iframe.src = appUrl;
			if (isPublic) {
				iframe.src += "/public";
			}
			if (isPreview) {
				iframe.src += "?preview=1";
			}
			iframe.style.position = "absolute";
			iframe.style.left = "0";
			iframe.style.top = "0";
			iframe.style.width = "100%";
			iframe.style.height = "100%";
			iframe.style.border = "0";

			iframe.className = "nexs nexs__iframe";
			iframe.id = scriptId.replace("script", "iframe");
			iframe.dataset.focused = false;
			iframe.onload = function (e) {
				var iframe = e.target;
				// initiate communications channel
				iframe.contentWindow.postMessage(
					JSON.stringify({ op: "init", id: iframe.id }),
					iframe.src.split("/").slice(0, 3).join("/"));
			};
			//scaleDiv.appendChild(iframe);
			iframeDiv.appendChild(iframe);

			parentScript.insertAdjacentElement("afterend", iframeDiv);
			parentScript.parentElement.removeChild(parentScript);
		};

		NEXS._private.parseCellAddr = function (a) {
			if (a === null) return null;
			// try the deprecated version first
			let r = NEXS._private.parseCellAddrDeprecated(a);
			if (r !== null && !isNaN(r.app) && !isNaN(r.view) && NEXS.validCell(r.cell)) {
				return r;
			} else {
				let result = { app: 0, view: 0, cell: "" };
				let match = a.match(/^(\[([^\]]*)\])?(.*)$/);
				let viewRef = null;
				let cellRef = null;
				if (typeof match[2] !== "undefined") {
					// match[2] = app name or index
					try {
						let appRef = match[2];
						if (!isNaN(Number(appRef))) {
							appRef = Number(appRef);
						}
						result.app = NEXS.app(appRef).index;
					} catch (e) {
						return null;
					}
				}
				if (typeof match[3] !== "undefined") {
					let f = null;
					try {
						// match[3] = view_name_or_index!range or range
						// The view name may be enclosed in single quotes, in which case we
						// use a different parsing strategy. Sheetnames may have an "!" character
						// so we split at the point of "'!" instead of "!"
						if (/^'/.test(match[3])) {
							f = match[3].split("'!");
							cellRef = f.pop();
							if (f.length) {
								viewRef = f.join("'!").slice(1);
							}
						} else {
							f = match[3].split("!");
							cellRef = f.pop();
							if (f.length) {
								viewRef = f.pop();
							}
						}
						if (cellRef === null) {
							return null;	// parse failed
						} else {
							if (viewRef !== null) {
								if (isNaN(Number(viewRef))) {
									// select the named view
									result.view = NEXS.app(result.app).view(viewRef).index;
								} else {
									result.view = NEXS.app(result.app).views()[viewRef].index;
								}
							}
							if (cellRef !== null) {
								cellRef = cellRef.split(":")[0].toUpperCase();
								let view = NEXS.app(result.app).view(result.view);
								if (typeof view.cells[cellRef] !== "undefined") {
									result.cell = cellRef;
								} else if (typeof view.nameList[cellRef.toLowerCase()] !== "undefined") {
									result.cell = view.nameList[cellRef.toLowerCase()];
								} else {
									return null;
								}
							} else {
								return null;
							}
						}
					} catch (e) {
						return null;
					}
				}
				return result;
			}
		};

		// this is the old "appIndex:viewIndex:cellAddr" method
		// The challenge was that it doesn't work well with app and view names
		// due to syntactical ambiguities
		NEXS._private.parseCellAddrDeprecated = function (a) {
			if (a === null) return null;
			let result = { app: 0, view: 0, cell: "" };
			let addr = a.toUpperCase().split(":");
			switch (addr.length) {
				case 1:
					result.cell = addr[0];
					break;
				case 2:
					result.view = Number(addr[0]);
					result.cell = addr[1];
					break;
				case 3:
					result.app = Number(addr[0]);
					result.view = Number(addr[1]);
					result.cell = addr[2];
					break;
				default:
					NEXS._private.consoleLog("malformed nexsCellAddr: " + addr);
					result = null;
			}
			if (isNaN(result.app) || isNaN(result.view) || !NEXS.validCell(result.cell)) {
				return null;
			} else {
				// translate visible view index to app.viewList index
				try {
					result.view = NEXS.app(result.app).views()[result.view].index;
				} catch (e) {
					return null;
				}
			}
			return result;
		};

		NEXS._private.processViewChanged = function (appIndex) {
			let visIndex = NEXS.app(appIndex).visIndex;
			let visName = NEXS.app(appIndex).view(visIndex).name;
			let elements = NEXS._private.viewSelectList;
			for (let i = 0; i < elements.length; i++) {
				let element = elements[i];
				switch (element.tagName) {
					case "INPUT":
						switch (element.type) {
							case "text":
								element.value = visName;
								break;
							case "number":
								element.value = visIndex;
								break;
							case "radio":
								element.checked = (element.value == visName);
								break;
						}
						break;
					case "SELECT":
						element.value = visName;
						break;
				}
			}
			document.dispatchEvent(NEXS._private.appList[appIndex].app.viewChgEvent);
		};

		NEXS._private.processUpdates = function (appIndex, cellMap) {
			var updateElements = function (view, cellList, type) {
				let elements = NEXS._private.outputList[type];
				for (let i = 0; i < elements.length; i++) {
					let addr = NEXS._private.parseCellAddr(elements[i].dataset.nexsCellAddr);
					if (addr === null) continue;
					if (addr.app != appIndex || addr.view != view) {
						continue;
					}
					for (cellAddr in cellList) {
						if (cellAddr == addr.cell) {
							let cell = cellList[cellAddr];
							switch (type) {
								case "raw":
									elements[i].innerText = cell.data;
									break;
								case "formatted":
									elements[i].innerText = cell.text;
									break;
								case "input":
									let input = elements[i];
									switch (input.tagName) {
										case "INPUT":
											switch (input.type) {
												case "text":
													input.value = cell.data;
													break;
												case "number":
													input.value = Number(cell.data);
													break;
												case "radio":
													input.checked = (input.value == cell.data);
													break;
												case "checkbox":
													input.checked = (cell.data != 0);
													break;
											}
											break;
										case "SELECT":
											input.value = cell.data;
											break;
									}
							}
						}
					}
				}
			}
			for (let i = 0; i < cellMap.length; i++) {
				updateElements(i, cellMap[i], "raw");
				updateElements(i, cellMap[i], "formatted");
				updateElements(i, cellMap[i], "input");
			}
			document.dispatchEvent(NEXS._private.appList[appIndex].app.appUpdateEvent);
		};

		NEXS._private.appList = [];

		// create a hidden DOM structure to process translations
		NEXS.translationDiv = document.createElement("div");
		NEXS.translationDiv.style.width = "0";
		NEXS.translationDiv.style.height = "0";
		NEXS.translationDiv.style.overflow = "hidden";
		NEXS.translationDiv.id = "nexs-translation-div";
		document.body.appendChild(NEXS.translationDiv);

		// Mutation observer to detect language changes in NEXS.translationDiv
		const translationsObserver = new MutationObserver(() => {
			// build translation array
			let nodes = NEXS.translationDiv.firstChild.childNodes;
			let translations = [];
			let language = document.documentElement.lang;
			for (const app of NEXS._private.appList) {
				appIndex = app.app.index;
				translations[appIndex] = []
				for (const node of nodes) {
					if (Number(node.dataset.appIndex) == appIndex) {
						translations[appIndex].push({
							viewIndex: Number(node.dataset.viewIndex),
							cellAddr: node.dataset.cellAddr,
							translation: node.innerText
						});	
					}
				}	
				// send the dictionary to the app for translation
				NEXS._private.sendClientMessage(appIndex, {
					op: "translate",
					lang: language = null ? 'auto' : language,
					translations: JSON.stringify(translations[appIndex]),
				});
			}
		});

		translationsObserver.observe(NEXS.translationDiv, {
			subtree: true,
			characterData: true,
		});

		const requestTranslation = function(appIndex = null, cellMap = null) {

			const processCell = function(appIndex, viewIndex, cellAddr) {
				let cell = NEXS._private.appList[appIndex].viewList[viewIndex].cells[cellAddr];
				if (['string', 'error'].indexOf(cell.datatype) >= 0 ||
					['date', 'time'].indexOf(cell.fmtclass) >= 0) {
					if (cell.text.length > 0) {
						translationsHTML += `<div data-app-index="${appIndex}" data-view-index="${viewIndex}" data-cell-addr="${cellAddr}">${cell.text}</div>`
					}
					needsTranslation = true;
				}
			}

			let needsTranslation = false;
			let translationsHTML = "";

			try {
				NEXS.translationDiv.firstChild.remove();
			} catch {}
			if (cellMap != null) {
				// updates translation
				for (let viewIndex = 0; viewIndex < cellMap.length; viewIndex++) {
					for (cellAddr in cellMap[viewIndex]) {
						processCell(appIndex, viewIndex, cellAddr);
					}
				}
			} else {
				// full translation
				for (const app of NEXS._private.appList) {
					for (const view of app.viewList) {
						for (cellAddr in view.cells) {
							processCell(app.app.index, view.index, cellAddr)
						}
					}
				}
			}
			if (needsTranslation) {
				NEXS.translationDiv.innerHTML = `<div>${translationsHTML}</div>`;
			} else {
				let language = document.documentElement.lang;
				for (const app of NEXS._private.appList) {
					appIndex = app.app.index;
					NEXS._private.sendClientMessage(appIndex, {
						op:				"translate",
						lang: language = null ? 'auto' : language,
						translations: JSON.stringify([]),
					});
				}
			}
		}

		const documentObserver = new MutationObserver(() => {
			let lang = document.documentElement.lang;
			if (typeof lang == 'undefined' || lang == 'en') {
				// untranslate
				for (const app of NEXS._private.appList) {
					appIndex = app.app.index;
					NEXS._private.sendClientMessage(appIndex, {
						op:		"languageChange",
						lang:	"en"
					})
					NEXS._private.sendClientMessage(appIndex, {
						op:				"untranslate",
					});	
				}
			} else {
				for (const app of NEXS._private.appList) {
					appIndex = app.app.index;
					NEXS._private.sendClientMessage(appIndex, {
						op:		"languageChange",
						lang:	lang
					})
				}
				requestTranslation();
			}
		});

		documentObserver.observe(document.documentElement, {
			attributes:			true,
			attributeFilter:	['lang'],
			subtree:			false,
		})



		window.addEventListener("message", function (e) {
			// first, check for "hello" protocol to verify origin
			if (e.data == "hello") {
				e.source.postMessage("hello", e.origin);
				return;
			}

			try {
				var data = JSON.parse(e.data);
				var iframe = document.getElementById(data.id);
				var iframeDiv = iframe.parentElement;
				var appIndex = Number(data.id.split("-").pop());
			} catch (e) {
				return;	// not a NExS message!
			}

			let language = document.documentElement.lang;
			if (typeof language == 'undefined') {
				// assume English
				language = 'en';
			}
			switch (data.op) {
				case "focuschange":
					break;
				case "resize":
					if (iframe !== null && !NEXS._private.appList[appIndex].app.focused) {
						// set padding-top of the container div based on height/width ratio
						// 2% paddingTop is added to fix cutoff at bottom
						if (NEXS._private.appList[appIndex].protocolVersion == 2) {
							iframeDiv.style.paddingTop = (data.height / data.width * 100) + "%";
						}
					}
					break;
				case "initApp":
					let thisApp = NEXS._private.appList[appIndex];
					thisApp.app.name = data.name;
					thisApp.viewsByName[thisApp.app.name] = thisApp.app;
					thisApp.viewList = data.views;
					try {
						thisApp.protocolVersion = data.version;
					} catch (e) {
						// no version info present
						thisApp.protocolVersion = 1;
					}
					let cellMap = [];
					for (let i = 0; i < data.views.length; i++) {
						let thisView = data.views[i];
						cellMap[i] = thisView.cells;
						thisView.app = thisApp;
						thisView.self = thisView;
						thisView.index = i;
						if (thisView.visible) {
							thisApp.visibleByIndex.push(thisView);
						}
						if (/^%%NExS/.test(thisView.name) === false) {
							thisApp.viewsByName[thisView.name.toLowerCase()] = thisView;
						}
						thisView.cell = function (cellref) {
							return NEXS._private.cell(thisView, cellref);
						}
						thisView.setInputs = function (data, autoRecalc) {
							NEXS._private.setInputs(thisView, data, autoRecalc);
						}
						thisView.setInput = function (cell, value, autoRecalc) {
							NEXS._private.setInput(thisView, cell, value, autoRecalc);
						}
						thisView.queueInputs = function (data) {
							NEXS._private.queueInputs(thisView, data);
						}
						thisView.queueInput = function (cell, value) {
							NEXS._private.queueInput(thisView, cell, value);
						}
						thisView.recalc = function () {
							NEXS._private.recalc(thisView);
						}
						data.views[i].sendData = thisView.setInputs;
					}
					thisApp.app.setInputs = thisApp.viewList[0].setInputs;
					thisApp.app.setInput = thisApp.viewList[0].setInput;
					thisApp.app.queueInputs = thisApp.viewList[0].queueInputs;
					thisApp.app.queueInput = thisApp.viewList[0].queueInput;
					thisApp.app.recalc = thisApp.viewList[0].recalc;
					thisApp.app.sendData = thisApp.setInputs;
					thisApp.app.cell = thisApp.viewList[0].cell;
					thisApp.app.self = thisApp.app;
					// populate options for any select.nexs__viewselect elements
					let elements = NEXS._private.viewSelectList;
					for (let i = 0; i < elements.length; i++) {
						let element = elements[i];
						if (element.tagName == "SELECT") {
							let app = element.dataset.nexsApp;
							if (typeof app === "undefined") {
								app = 0;	// default
							}
							if (Number(app) != appIndex) continue;
							let options = "";
							for (let j = 0; j < data.views.length; j++) {
								if (data.views[j].visible) {
									options += "<option>" + data.views[j].name + "</option>";
								}
							}
							element.innerHTML = options;
						}
					}
					thisApp.app.appUpdateEvent = new CustomEvent("nexsappupdated", {
						detail: { appIndex: appIndex }
					});
					thisApp.app.viewChgEvent = new CustomEvent("nexsviewchanged", {
						detail: { appIndex: appIndex }
					});
					thisApp.app.appInitEvent = new CustomEvent("nexsappinit", {
						detail: { appIndex: appIndex }
					});
					thisApp.app.recalcSettledEvent = new CustomEvent("recalcsettled", {
						detail: { appIndex: appIndex }
					});
					NEXS._private.processUpdates(appIndex, cellMap);
					if (language != 'en') {
						requestTranslation();
					}
					NEXS._private.processViewChanged(appIndex);
					document.dispatchEvent(NEXS._private.appList[appIndex].app.appInitEvent);
					NEXS._private.sendClientMessage(appIndex, { op: "fit" });
					break;
				case "updateCellMap":
					for (let i = 0; i < data.cells.length; i++) {
						let cellList = data.cells[i];
						for (addr in cellList) {
							NEXS._private.appList[appIndex].viewList[i].cells[addr] = cellList[addr];
						}
					}
					NEXS._private.processUpdates(appIndex, data.cells);
					if (language != 'en') {
						requestTranslation(appIndex, data.cells);
					}
					if (NEXS._private.appList[appIndex].busy_timeout != null) {
						clearTimeout(NEXS._private.appList[appIndex].busy_timeout);
					}
					NEXS._private.appList[appIndex].busy_timeout = setTimeout(() => {
						// dispatch a recalcSettledEvent after busy_delay
						document.dispatchEvent(NEXS._private.appList[appIndex].app.recalcSettledEvent);
					}, NEXS.busy_delay);
					break;
				case "viewChanged":
					NEXS._private.appList[appIndex].app.visIndex = data.index;
					NEXS._private.processViewChanged(appIndex);
					NEXS._private.sendClientMessage(appIndex, { op: "fit" });
					break;
				case "actionbutton":
					document.dispatchEvent(new CustomEvent("nexsbuttonclick",
						{
							detail: {
								appIndex: appIndex,
								view: data.view,
								cell: data.cell,
								text: data.text,
								datatype: data.datatype,
								data: data.data,
								extra: data.extra,
							}
						}));
			}
		});

		NEXS._private.processResize = function () {
			let viewportmeta = document.querySelector('meta[name="viewport"]');
			if (viewportmeta)
				viewportmeta.setAttribute('content', "width=device-width, initial-scale=1.0");
			if (NEXS._private.resizeTimeout !== null) {
				clearTimeout(NEXS._private.resizeTimeout);
			}
			NEXS._private.resizeTimeout = setTimeout(function () {
				for (let i = 0; i < NEXS.appCount; i++) {
					NEXS._private.consoleLog("host sending fit request on orientationchange");
					NEXS._private.sendClientMessage(i, { op: "fit" });
				}
			}, 50);
		}

		NEXS._private.iOS = !!window.navigator.userAgent && /iPad|iPhone|iPod/.test(window.navigator.userAgent);
		if (NEXS._private.iOS) {
			window.addEventListener("orientationchange", function (e) { NEXS._private.processResize(e) });
		} else {
			window.addEventListener("resize", function (e) { NEXS._private.processResize(e) });
		}

		document.addEventListener("change", function (e) {
			// handle nexs__input and nexs__viewselect classes
			let classes = e.target.classList;
			var i;
			for (i = 0; i < classes.length; i++) {
				if (classes[i] == "nexs__input" || classes[i] == "nexs__viewselect") break;
			}
			if (i == classes.length) return;	// not a nexs__input
			// At this point we know we have a change event on a nexs__input or nexs__viewselect
			let cls = classes[i];
			switch (cls) {
				case "nexs__input":
					let addr = NEXS._private.parseCellAddr(e.target.dataset.nexsCellAddr);
					if (addr === null) return;
					NEXS._private.sendClientMessage(addr.app, {
						op: "input",
						viewIndex: addr.view,
						cell: addr.cell,
						value: e.target.value
					});
					break;
				case "nexs__viewselect":
					let appRef = e.target.dataset.nexsApp;
					if (typeof appRef === "undefined") {
						appRef = 0;	// make it default
					}
					let index = Number(appRef);
					if (Number.isNaN(index) === false) {
						appRef = index;
					}
					let view = e.target.value;
					index = Number(view);
					if (Number.isNaN(index) === false) {
						view = index;
					}
					NEXS.app(appRef).setView(view);
					break;
			}
		});

	};

	thisScript.id = "nexs-embed-script-" + NEXS.appCount;

	NEXS._private.appList[NEXS.appCount] = {
		app: {
			url: appUrl,
			scriptId: thisScript.id,
			iframeId: thisScript.id.replace("script", "iframe"),
			self: this,
			index: NEXS.appCount,
			view: function (viewId) {
				return NEXS._private.view(this, viewId);
			},
			views: function () {
				return NEXS._private.appList[this.index].visibleByIndex;
			},
			setView: function (visId) {
				return NEXS._private.setView(this, visId);
			},
			visIndex: 0,	// default is the first visible view
		},
		viewList: [],
		visibleByIndex: [],
		viewsByName: {},
	};

	//
	// public interfaces
	//

	NEXS.loggingEnabled = false;

	NEXS.app = function (appId) {
		// returns the associated app object
		// appId is either the app index or name
		let appList = NEXS._private.appList;
		let consoleLog = NEXS._private.consoleLog;
		switch (typeof appId) {
			case "number":
				if (appId < 0 || appId > appList.length - 1) {
					consoleLog("appId " + appId + "out of range");
				} else {
					return appList[appId].app;
				}
				break;
			case "string":
				for (let i = 0; i < appList.length; i++) {
					if (appList[i].app.name.toLowerCase() == appId.toLowerCase()) {
						return appList[i].app;
					}
				}
				consoleLog("appId " + appId + " not found");
				break;
			default:
				consoleLog("appId " + appId + " must be the app index or name");
		}
		return;
	};

	NEXS.view = function (viewId) {
		// convenience method for selecting a view from app(0)
		return NEXS.app(0).view(viewId);
	};

	NEXS.views = function () {
		// convenience method for selecting a view from app(0)
		return NEXS.app(0).views();
	};

	NEXS.cell = function (cellref) {
		// convenience method for selecting a cell from app(0).view(0)
		return NEXS.app(0).view(0).cell(cellref);
	};

	NEXS.setView = function (visId) {
		// convenience method for setting the visible view for app(0)
		return NEXS.app(0).setView(visId)
	};

	NEXS.setInputs = function (data, autoRecalc) {
		// convenience method for setting inputs app(0).view(0)
		return NEXS.app(0).view(0).setInputs(data, autoRecalc)
	};

	NEXS.setInput = function (cell, value, autoRecalc) {
		// convenience method for setting inputs app(0).view(0)
		return NEXS.app(0).view(0).setInput(cell, value, autoRecalc)
	};

	NEXS.queueInputs = function (data) {
		// convenience method for setting inputs app(0).view(0)
		return NEXS.app(0).view(0).queueInputs(data)
	};

	NEXS.queueInput = function (cell, value) {
		// convenience method for setting inputs app(0).view(0)
		return NEXS.app(0).view(0).queueInput(cell, value)
	};

	NEXS.recalc = function () {
		return NEXS.app(0).view(0).recalc()
	}

	NEXS.sendData = NEXS.setInputs;

	NEXS._private.setView = function (app, visId) {
		// sets the displayed view to the index
		// visId is the i'th visible view or a visible view name
		// referenced as app.setView(visId)
		let consoleLog = NEXS._private.consoleLog;
		// make a list of visible views
		let visList = app.views();
		// validate visId
		if (Number(visId) == visId) {
			visId = Number(visId);
		}
		switch (typeof visId) {
			case "number":
				if (visId < 0 || visId > visList.length - 1) {
					consoleLog("visId " + visId + " out of range");
					visId = null;
				}
				break;
			case "string":
				for (let i = 0; i < visList.length; i++) {
					if (visList[i].name == visId) {
						visId = i;
					}
				}
				if (typeof visId != "number") {
					consoleLog("visId " + visId + " is not a visible view");
					visId = null;
				}
				break;
			case "undefined":	// when not specified, return the current visIndex;
				return app.visIndex;
			default:
				consoleLog("visId " + visId + " must be a visible view index or name");
		}
		if (visId !== null) {
			// send a message to the iframe to set the view
			NEXS._private.sendClientMessage(app.index, { op: "setView", index: visId });
			return visId;
		} else {
			return null;
		}
	};

	NEXS._private.view = function (app, viewId) {
		// returns the associated view object
		// viewId is either the view index or name
		// referenced as app.view(viewID)
		if (Number(viewId) == viewId) {
			return NEXS._private.appList[app.index].visibleByIndex[viewId];
		} else {
			return NEXS._private.appList[app.index].viewsByName[viewId.toLowerCase()];
		}
	};

	NEXS._private.cell = function (view, cellref) {
		// returns a clone of the associated cell object
		// cloning makes it effectively read-only
		// cellref is the cell reference (e.g., B17)
		// referenced as view.cell(cellref)
		let consoleLog = NEXS._private.consoleLog;
		switch (typeof cellref) {
			case "string":
				let cell = view.cells[cellref.toUpperCase()];
				if (cell === null) {
					// try lookup by range name
					cell = view.cells[view.nameList[cellref.toLowerCase()].split(":")[0]];
				}
				if (cell !== null) {
					return Object.assign({}, cell);
				}
				break;
			default:
				consoleLog("cellref " + cellref + "not found");
		}
		return null;
	};

	NEXS._private.setInputs = function (view, data, autoRecalc) {
		// sends array of [cell,value] pairs to the view
		// all cell references must be editable cells within the view
		// referenced as view.setInputs(data)

		let consoleLog = NEXS._private.consoleLog;
		if (typeof autoRecalc === "undefined") {
			autoRecalc = true;	// provides backward compatibility
		} else {
			autoRecalc = !!autoRecalc;	// ensure boolean type
		}
		
		let sendCvpList = function (view, cvpList, autoRecalc) {
			NEXS._private.sendClientMessage(view.app.app.index, {
				op: "inputList",
				viewIndex: view.index,
				cellValuePairs: cvpList,
				autoRecalc: autoRecalc
			});
		};
		
		// generate cell-value pair list
		let cvpList = [];
		let processCvp = function (cell, value) {
			let rangeref = view.nameList[cell.toLowerCase()];
			if (typeof rangeref !== "undefined") {
				cvpList.push(rangeref.split(":")[0]);
				cvpList.push(value);
			} else if (NEXS.validCell(cell)) {
				cvpList.push(cell);
				cvpList.push(value);
			}
		};
		
		// process data
		if (Array.isArray(data) && data.length % 2 == 0) {
			// first, cycle through the data and convert range names to cell references
			for (let i = 0; i < data.length; i += 2) {
				processCvp(data[i], data[i + 1]);
			}
			sendCvpList(view, cvpList, autoRecalc);
		} else if (typeof data === "object" && data !== null) {
			// assume it's a dictionary of cell:value pairs
			for (let cell in data) {
				processCvp(cell, data[cell]);
			}
			sendCvpList(view, cvpList, autoRecalc);
		} else {
			consoleLog("data must be an array of [cell,value] pairs");
		}
	};

	NEXS._private.setInput = function (view, cell, value, autoRecalc) {
		// queues a single input and auto recalcs unless autoRecalc != true
		NEXS._private.setInputs(view, [cell, value], autoRecalc);
	};

	NEXS._private.queueInputs = function (view, data) {
		// same as above, but sets autoRecalc to false
		NEXS._private.setInputs(view, data, false);
	};

	NEXS._private.queueInput = function (view, cell, value) {
		// queues a single input
		NEXS._private.setInputs(view, [cell, value], false);
	};

	NEXS._private.recalc = function (view) {
		NEXS._private.sendClientMessage(view.app.app.index, {
			op: "recalc"
		});
	};

	// activate the app
	let scriptId = NEXS._private.appList[NEXS.appCount].app.scriptId;
	NEXS._private.activateApp(NEXS._private.appList[NEXS.appCount].app.url, scriptId);
	NEXS.appCount++;
})();
