const {createElement}=require("react");
const {LinearArrowsArrowRotateRight24}=require("../icons/LinearArrowsArrowRotateRight24.cjs");
const styles={linear:LinearArrowsArrowRotateRight24};
function ArrowRotateRight24({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowRotateRight24=ArrowRotateRight24;
