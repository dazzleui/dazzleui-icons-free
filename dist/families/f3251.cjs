const {createElement}=require("react");
const {LinearTextFormattingBorderRight}=require("../icons/LinearTextFormattingBorderRight.cjs");
const styles={linear:LinearTextFormattingBorderRight};
function BorderRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BorderRight=BorderRight;
