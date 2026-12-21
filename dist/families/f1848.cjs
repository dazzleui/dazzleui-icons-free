const {createElement}=require("react");
const {LinearArrowsCornerDownLeft}=require("../icons/LinearArrowsCornerDownLeft.cjs");
const styles={linear:LinearArrowsCornerDownLeft};
function CornerDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CornerDownLeft=CornerDownLeft;
