const {createElement}=require("react");
const {LinearArrowsArrowCircleDownLeft}=require("../icons/LinearArrowsArrowCircleDownLeft.cjs");
const styles={linear:LinearArrowsArrowCircleDownLeft};
function ArrowCircleDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowCircleDownLeft=ArrowCircleDownLeft;
