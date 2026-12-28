/**
 * API 定義はリポジトリ直下の yml を相対パスで読む。複製は置かない。
 * API は公開していないため、Try it out は無効にする。
 * validatorUrl は既定値だと外部の検証サービスに通信するため null にする。
 * Authorize は yml の servers を基準に認可ページを開き、閲覧者の 127.0.0.1:8000 に入力値が渡るため表示しない。
 */
SwaggerUIBundle({
  url: '../Fhase1_API.yml',
  dom_id: '#swagger-ui',
  supportedSubmitMethods: [],
  validatorUrl: null,
  plugins: [{ wrapComponents: { authorizeBtn: () => () => null } }],
});
