const {createElement}=require("react");
const {LinearArrowsArrowUpLeft}=require("../icons/LinearArrowsArrowUpLeft.cjs");
const styles={linear:LinearArrowsArrowUpLeft};
function ArrowUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpLeft=ArrowUpLeft;
