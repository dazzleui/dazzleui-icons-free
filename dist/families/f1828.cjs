const {createElement}=require("react");
const {LinearArrowsChevronDownDot}=require("../icons/LinearArrowsChevronDownDot.cjs");
const styles={linear:LinearArrowsChevronDownDot};
function ChevronDownDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronDownDot=ChevronDownDot;
