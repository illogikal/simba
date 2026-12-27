// <address-form> in zh. Keys follow address-form.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "地址表单",
	description: "按所在国家的方式询问地址的表单：该国的字段、该国的顺序、该国的叫法——没有邮编的国家就根本不显示邮编。",
	props: {
		countries: {
			description:
				"可选的国家：分组名、国家代码，或两者混用。如 `eu`、`europe,GB,CH`、`US,CA,MX`。只有一个国家时即固定，并隐藏该行。",
		},
		exceptCountries: {
			description: "要从该集合中移除的国家/地区。与 `countries` 一样，可用分组或代码。",
		},
		onlyCountries: {
			description: "将集合收窄到这些。此项与 `exceptCountries` 都无法添加集合中从未有过的国家/地区。",
		},
		countryNote: {
			description:
				"在哪里说明表单接受哪些国家/地区：`field` 在国家/地区选择器下方，`form` 在整个表单下方，留空则不显示。",
		},
		except: {
			description: "要去掉的字段，用逗号分隔。",
		},
		only: {
			description: "只保留这些字段。它和 `except` 都不能添加该国没有的字段。",
		},
		errors: {
			description: "按字段给出的说明，形如 `field=message`。在此列出的字段视为有误，说明文字成为该字段的提示。",
		},
		fieldHelp: {
			description: "按字段给出的提示，格式相同。字段没有错误时显示在其下方。",
		},
		labels: {
			description: "按字段覆盖标签，格式相同，例如 `postalCode=邮编`。",
		},
		autocompleteSection: {
			description: "自动填充的分区，适用于同时有收货地址和账单地址的页面。",
		},
		submitted: {
			description: "尝试提交后置位：此后所有错误都会显示，无论该字段是否被访问过。",
		},
		touched: {
			description: "哪些字段已被离开，以便错误等到那时再显示。",
		},
		country: {
			description: "使用哪个国家的版式，用 ISO 代码表示。更改后整张表单重绘。",
		},
		helpText: {
			description: "整张表单下方的提示。",
		},
		errorText: {
			description: "表单有误时显示的说明。它替换提示，而不是叠在提示下方。",
		},
		label: {
			description: "表单上方的标题。",
		},
		short: {
			description: "只保留配送所需：去掉公司一行。",
		},
		hideCountry: {
			description: "隐藏国家一行，适用于已确定寄往何处的表单。",
		},
		size: {
			description: "字段的大小。",
		},
		required: {
			description: "把显示出来的每个字段都标为必填。",
		},
		disabled: {
			description: "把表单置灰并停止接受输入。",
		},
		readOnly: {
			description: "显示内容但不允许修改。",
		},
		validation: {
			description: "字段按中性、有效还是无效来绘制。",
		},
		givenName: {
			description: "名。",
		},
		familyName: {
			description: "姓。",
		},
		firstFamilyName: {
			description: "第一姓氏，用于需要两个姓的国家。",
		},
		secondFamilyName: {
			description: "第二姓氏，用于需要两个姓的国家。",
		},
		companyName: {
			description: "公司名称，当该国版式有这一行时。",
		},
		address1: {
			description: "街道和门牌号。",
		},
		address2: {
			description: "公寓、房间或楼层。",
		},
		addressNum: {
			description: "楼号，当该国单独询问时。",
		},
		city: {
			description: "城市。",
		},
		postalCode: {
			description: "邮政编码。没有邮编的国家不会显示该字段。",
		},
		state: {
			description: "州，当该国这样称呼时。",
		},
		region: {
			description: "地区，当该国这样称呼时。",
		},
		province: {
			description: "省，当该国这样称呼时。",
		},
		prefecture: {
			description: "都道府县，日本的叫法。",
		},
		republic: {
			description: "共和国，俄罗斯的叫法。",
		},
		do: {
			description: "道，韩国的叫法。",
		},
		si: {
			description: "市，韩国的叫法。",
		},
		gu: {
			description: "区，韩国的叫法。",
		},
		dong: {
			description: "洞，韩国的叫法。",
		},
	},
	presets: {
		narrowed: "欧盟，除岛国外",
		noteOnForm: "表单下方的说明",
		euOnly: "仅欧盟",
		fixed: "固定国家",
		invalid: "带错误",
		default: "默认",
		japan: "日本",
		britain: "英国",
		noPostalCode: "无邮编",
		short: "精简",
		known: "已知国家",
	},
	events: {
		input: "任一字段变化时。detail 携带字段、其值以及完整地址。",
	},
};
