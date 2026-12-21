const {createElement}=require("react");
const {LinearArrowsChevronUpRight}=require("../icons/LinearArrowsChevronUpRight.cjs");
const styles={linear:LinearArrowsChevronUpRight};
function ChevronUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronUpRight=ChevronUpRight;
