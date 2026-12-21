const {createElement}=require("react");
const {LinearArrowsArrowCircleDown}=require("../icons/LinearArrowsArrowCircleDown.cjs");
const styles={linear:LinearArrowsArrowCircleDown};
function ArrowCircleDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowCircleDown=ArrowCircleDown;
