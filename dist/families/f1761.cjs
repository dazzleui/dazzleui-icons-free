const {createElement}=require("react");
const {LinearArrowsArrowDownToArc}=require("../icons/LinearArrowsArrowDownToArc.cjs");
const styles={linear:LinearArrowsArrowDownToArc};
function ArrowDownToArc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownToArc=ArrowDownToArc;
