import { App, PluginSettingTab, Setting, SettingDefinitionItem } from "obsidian";
import MyPlugin from "./main";

/** The settings this plugin saves. */
export interface MyPluginSettings {
	/** An example text setting. */
	mySetting: string;
}

/** The value of each setting until the user changes it. */
export const DEFAULT_SETTINGS: MyPluginSettings = {
	mySetting: 'default'
}

/** The plugin's tab in the Obsidian settings window. */
export class SampleSettingTab extends PluginSettingTab {
	plugin: MyPlugin;

	constructor(app: App, plugin: MyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	/**
	 * Declares the tab's settings for Obsidian 1.13 and later, so they also
	 * appear in the settings search. Older versions use {@link SampleSettingTab.display}.
	 */
	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: 'Settings #1',
				desc: 'It\'s a secret',
				control: {
					type: 'text',
					key: 'mySetting',
					placeholder: 'Enter your secret',
					defaultValue: DEFAULT_SETTINGS.mySetting,
				},
			},
		];
	}

	/** Builds the tab's content each time the user opens it. */
	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Settings #1')
			.setDesc('It\'s a secret')
			.addText(text => text
				.setPlaceholder('Enter your secret')
				.setValue(this.plugin.settings.mySetting)
				.onChange(async (value: string) => {
					this.plugin.settings.mySetting = value;
					await this.plugin.saveSettings();
				}));
	}
}
