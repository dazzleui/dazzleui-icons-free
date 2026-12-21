const {createElement}=require("react");
const {LinearTextFormattingRightToLeftTextDirection}=require("../icons/LinearTextFormattingRightToLeftTextDirection.cjs");
const styles={linear:LinearTextFormattingRightToLeftTextDirection};
function RightToLeftTextDirection({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RightToLeftTextDirection=RightToLeftTextDirection;
