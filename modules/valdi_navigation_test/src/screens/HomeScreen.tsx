import { Component } from "valdi_core/src/Component";
import { ImageView, Label, View } from "valdi_tsx/src/NativeTemplateElements";
import { Style } from "valdi_core/src/Style";
import { systemBoldFont, systemFont } from "valdi_core/src/SystemFont";
import { AttributedText } from "valdi_tsx/src/AttributedText";
import { AttributedTextBuilder } from "valdi_core/src/utils/AttributedTextBuilder";
import { Device } from "valdi_core/src/Device";
import { NavigationController } from "valdi_navigation/src/NavigationController";
import res from "../../res";
import { DetailScreen } from "./DetailScreen";

/**
 * @ViewModel
 */
export interface HomeScreenViewModel {
  hotReloaderConnected: boolean;
  navigationController: NavigationController;
}

/**
 * @Component
 */
export class HomeScreen extends Component<HomeScreenViewModel> {
  onRender(): void {
    <view style={styles.main}>
      <image style={styles.logo} src={res.valdi} />
      <layout padding={20}>
        <label style={styles.title} value={`Welcome to Valdi!`} />
      </layout>
      <label style={styles.subtitle} value={this.renderLabel()} />

      <view style={styles.buttonContainer}>
        <view style={styles.button} onTap={this.handleNavigateToDetail}>
          <label style={styles.buttonText} value="Go to Detail Screen →" />
        </view>
      </view>
    </view>;
  }

  private handleNavigateToDetail = () => {
    this.viewModel.navigationController.push(
      DetailScreen,
      {
        title: "Detail Screen",
        message: "You navigated here from HomeScreen!",
      },
      {}
    );
  };

  private renderLabel(): AttributedText {
    const textBuilder = new AttributedTextBuilder();

    textBuilder.appendText("This is currently running on ");
    textBuilder.appendStyled({
      content: this.getPlatformString(),
      attributes: {
        color: "red",
        font: systemBoldFont(20),
      },
    });

    textBuilder.appendText("\nHot reloader ");
    if (this.viewModel.hotReloaderConnected) {
      textBuilder.appendStyled({
        content: "connected",
        attributes: {
          color: "green",
          font: systemBoldFont(20),
        },
      });
    } else {
      textBuilder.appendStyled({
        content: "disconnected",
        attributes: {
          color: "red",
          font: systemBoldFont(20),
        },
      });
    }

    return textBuilder.build();
  }

  private getPlatformString(): string {
    if (Device.isDesktop()) {
      return "Desktop";
    } else if (Device.isIOS()) {
      return "iOS";
    } else if (Device.isAndroid()) {
      return "Android";
    } else {
      return "Unknown";
    }
  }
}

const styles = {
  main: new Style<View>({
    backgroundColor: "white",
    justifyContent: "center",
    flexGrow: 1,
  }),
  logo: new Style<ImageView>({
    width: 80,
    height: 80,
    alignSelf: "center",
    borderRadius: 16,
    boxShadow: "0 0 3 rgba(0, 0, 0, 0.15)",
  }),
  title: new Style<Label>({
    color: "black",
    font: systemBoldFont(24),
    accessibilityCategory: "header",
    alignSelf: "center",
  }),
  subtitle: new Style<Label>({
    alignSelf: "center",
    color: "black",
    font: systemFont(20),
    numberOfLines: 0,
    textAlign: "center",
  }),
  buttonContainer: new Style<View>({
    marginTop: 40,
    alignItems: "center",
  }),
  button: new Style<View>({
    backgroundColor: "#007AFF",
    paddingLeft: 24,
    paddingRight: 24,
    paddingTop: 12,
    paddingBottom: 12,
    borderRadius: 8,
  }),
  buttonText: new Style<Label>({
    color: "white",
    font: systemBoldFont(16),
  }),
};
