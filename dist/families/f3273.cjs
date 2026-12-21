const {createElement}=require("react");
const {LinearTextFormattingH2}=require("../icons/LinearTextFormattingH2.cjs");
const styles={linear:LinearTextFormattingH2};
function H2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.H2=H2;
