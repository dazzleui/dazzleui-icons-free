const {createElement}=require("react");
const {LinearTextFormattingFontCase}=require("../icons/LinearTextFormattingFontCase.cjs");
const styles={linear:LinearTextFormattingFontCase};
function FontCase({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FontCase=FontCase;
