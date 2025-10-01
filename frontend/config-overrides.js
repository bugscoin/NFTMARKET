const WebpackObfuscator = require('webpack-obfuscator');

module.exports = function override(config, env) {
  if (env === 'production') {
    // JavaScript Obfuscator 플러그인 설정 - 호환성을 위해 일부 옵션 완화
    config.plugins.push(
      new WebpackObfuscator({
        rotateStringArray: true,
        stringArray: true,
        stringArrayEncoding: ['base64'],
        stringArrayThreshold: 0.75,
        identifierNamesGenerator: 'hexadecimal',
        shuffleStringArray: true,
        splitStrings: false,        // 문자열 분할 비활성화
        transformObjectKeys: false, // 객체 키 변환 비활성화
        unicodeEscapeSequence: false,
        controlFlowFlattening: false, // 제어 흐름 평탄화 비활성화
        deadCodeInjection: false,    // 죽은 코드 주입 비활성화
        debugProtection: false,
        disableConsoleOutput: false, // 콘솔 출력 유지
        selfDefending: false,        // 자기 방어 비활성화
      }, ['node_modules/**']) // node_modules 폴더의 코드는 난독화에서 제외
    );
  }
  
  return config;
};
