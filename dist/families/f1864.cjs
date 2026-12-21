const {createElement}=require("react");
const {LinearArrowsLoopVertical}=require("../icons/LinearArrowsLoopVertical.cjs");
const styles={linear:LinearArrowsLoopVertical};
function LoopVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LoopVertical=LoopVertical;
