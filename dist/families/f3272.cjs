const {createElement}=require("react");
const {LinearTextFormattingH1}=require("../icons/LinearTextFormattingH1.cjs");
const styles={linear:LinearTextFormattingH1};
function H1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.H1=H1;
