const {createElement}=require("react");
const {LinearTextFormattingFont}=require("../icons/LinearTextFormattingFont.cjs");
const styles={linear:LinearTextFormattingFont};
function Font({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Font=Font;
