const {createElement}=require("react");
const {LinearArrowsArrowCircleRight}=require("../icons/LinearArrowsArrowCircleRight.cjs");
const styles={linear:LinearArrowsArrowCircleRight};
function ArrowCircleRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowCircleRight=ArrowCircleRight;
