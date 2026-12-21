const {createElement}=require("react");
const {LinearArrowsChevronUp}=require("../icons/LinearArrowsChevronUp.cjs");
const styles={linear:LinearArrowsChevronUp};
function ChevronUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronUp=ChevronUp;
