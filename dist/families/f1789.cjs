const {createElement}=require("react");
const {LinearArrowsArrowRightToArc}=require("../icons/LinearArrowsArrowRightToArc.cjs");
const styles={linear:LinearArrowsArrowRightToArc};
function ArrowRightToArc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowRightToArc=ArrowRightToArc;
