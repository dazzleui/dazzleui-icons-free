const {createElement}=require("react");
const {LinearArrowsArrowRightFromArc}=require("../icons/LinearArrowsArrowRightFromArc.cjs");
const styles={linear:LinearArrowsArrowRightFromArc};
function ArrowRightFromArc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowRightFromArc=ArrowRightFromArc;
