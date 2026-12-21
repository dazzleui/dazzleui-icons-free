const {createElement}=require("react");
const {LinearArrowsArrowsLeftRight}=require("../icons/LinearArrowsArrowsLeftRight.cjs");
const styles={linear:LinearArrowsArrowsLeftRight};
function ArrowsLeftRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowsLeftRight=ArrowsLeftRight;
