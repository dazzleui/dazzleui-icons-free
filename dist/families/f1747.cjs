const {createElement}=require("react");
const {LinearArrowsArrowCircleLeft}=require("../icons/LinearArrowsArrowCircleLeft.cjs");
const styles={linear:LinearArrowsArrowCircleLeft};
function ArrowCircleLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowCircleLeft=ArrowCircleLeft;
