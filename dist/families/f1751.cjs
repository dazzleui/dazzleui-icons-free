const {createElement}=require("react");
const {LinearArrowsArrowCircleUp}=require("../icons/LinearArrowsArrowCircleUp.cjs");
const styles={linear:LinearArrowsArrowCircleUp};
function ArrowCircleUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowCircleUp=ArrowCircleUp;
