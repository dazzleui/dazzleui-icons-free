const {createElement}=require("react");
const {LinearArrowsArrowUpFromArc}=require("../icons/LinearArrowsArrowUpFromArc.cjs");
const styles={linear:LinearArrowsArrowUpFromArc};
function ArrowUpFromArc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpFromArc=ArrowUpFromArc;
