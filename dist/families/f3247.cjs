const {createElement}=require("react");
const {LinearTextFormattingBorderHorizontal}=require("../icons/LinearTextFormattingBorderHorizontal.cjs");
const styles={linear:LinearTextFormattingBorderHorizontal};
function BorderHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BorderHorizontal=BorderHorizontal;
