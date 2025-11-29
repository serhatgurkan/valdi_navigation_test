import { Label, View } from "valdi_tsx/src/NativeTemplateElements";
import { Style } from "valdi_core/src/Style";
import { systemBoldFont, systemFont } from "valdi_core/src/SystemFont";
import { NavigationPage } from "valdi_navigation/src/NavigationPage";
import { NavigationPageComponent } from "valdi_navigation/src/NavigationPageComponent";

/**
 * @ViewModel
 */
export interface DetailScreenViewModel {
  title: string;
  message: string;
}

/**
 * @Component
 */
@NavigationPage(module)
export class DetailScreen extends NavigationPageComponent<DetailScreenViewModel> {
  onRender(): void {
    <view style={styles.container}>
      <view style={styles.header}>
        <view style={styles.backButton} onTap={this.handleBack}>
          <label style={styles.backButtonText} value="← Back" />
        </view>
        <label style={styles.headerTitle} value={this.viewModel.title} />
        <view style={styles.spacer} />
      </view>

      <view style={styles.content}>
        <label style={styles.message} value={this.viewModel.message} />

        <view style={styles.infoCard}>
          <label style={styles.infoTitle} value="Navigation Info" />
          <label
            style={styles.infoText}
            value="This page was pushed using navigationController.push()"
          />
          <label
            style={styles.infoText}
            value="Tap 'Back' or swipe from left edge to go back."
          />
        </view>

        <view style={styles.presentButton} onTap={this.handlePresentModal}>
          <label style={styles.buttonText} value="Present Modal" />
        </view>
      </view>
    </view>;
  }

  private handleBack = () => {
    this.navigationController.pop();
  };

  private handlePresentModal = () => {
    this.navigationController.present(
      ModalScreen,
      { title: "Modal Screen" },
      {}
    );
  };
}

export interface ModalScreenViewModel {
  title: string;
}

/**
 * @Component
 */
@NavigationPage(module)
export class ModalScreen extends NavigationPageComponent<ModalScreenViewModel> {
  onRender(): void {
    <view style={modalStyles.container}>
      <view style={modalStyles.header}>
        <view style={modalStyles.closeButton} onTap={this.handleDismiss}>
          <label style={modalStyles.closeButtonText} value="✕ Close" />
        </view>
      </view>

      <view style={modalStyles.content}>
        <label style={modalStyles.title} value={this.viewModel.title} />
        <label
          style={modalStyles.description}
          value="This is a modal presented using navigationController.present()"
        />
        <label
          style={modalStyles.description}
          value="Tap 'Close' or swipe down to dismiss."
        />
      </view>
    </view>;
  }

  private handleDismiss = () => {
    this.navigationController.dismiss(true);
  };
}

const styles = {
  container: new Style<View>({
    flexGrow: 1,
    backgroundColor: "white",
  }),
  header: new Style<View>({
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 60,
    paddingLeft: 16,
    paddingRight: 16,
    paddingBottom: 16,
    border: "0 0 1 0 solid #E0E0E0",
  }),
  backButton: new Style<View>({
    padding: 8,
  }),
  backButtonText: new Style<Label>({
    color: "#007AFF",
    font: systemFont(16),
  }),
  headerTitle: new Style<Label>({
    flexGrow: 1,
    color: "black",
    font: systemBoldFont(18),
    textAlign: "center",
  }),
  spacer: new Style<View>({
    width: 60,
  }),
  content: new Style<View>({
    flexGrow: 1,
    padding: 24,
    alignItems: "center",
  }),
  message: new Style<Label>({
    color: "black",
    font: systemFont(18),
    textAlign: "center",
    marginBottom: 32,
  }),
  infoCard: new Style<View>({
    backgroundColor: "#F5F5F5",
    padding: 20,
    borderRadius: 12,
    width: "100%",
    marginBottom: 32,
  }),
  infoTitle: new Style<Label>({
    color: "black",
    font: systemBoldFont(16),
    marginBottom: 12,
  }),
  infoText: new Style<Label>({
    color: "#666666",
    font: systemFont(14),
    marginBottom: 8,
    numberOfLines: 0,
  }),
  presentButton: new Style<View>({
    backgroundColor: "#34C759",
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

const modalStyles = {
  container: new Style<View>({
    flexGrow: 1,
    backgroundColor: "#F0F0F0",
  }),
  header: new Style<View>({
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingTop: 60,
    paddingLeft: 16,
    paddingRight: 16,
    paddingBottom: 16,
  }),
  closeButton: new Style<View>({
    padding: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 8,
  }),
  closeButtonText: new Style<Label>({
    color: "#333333",
    font: systemBoldFont(14),
  }),
  content: new Style<View>({
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  }),
  title: new Style<Label>({
    color: "black",
    font: systemBoldFont(28),
    marginBottom: 24,
  }),
  description: new Style<Label>({
    color: "#666666",
    font: systemFont(16),
    textAlign: "center",
    marginBottom: 12,
    numberOfLines: 0,
  }),
};
