const {createElement}=require("react");
const {LinearArrowsArrowUpRight}=require("../icons/LinearArrowsArrowUpRight.cjs");
const styles={linear:LinearArrowsArrowUpRight};
function ArrowUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpRight=ArrowUpRight;
