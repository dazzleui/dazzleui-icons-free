const {createElement}=require("react");
const {LinearTextFormattingBorderVertical}=require("../icons/LinearTextFormattingBorderVertical.cjs");
const styles={linear:LinearTextFormattingBorderVertical};
function BorderVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BorderVertical=BorderVertical;
