const {createElement}=require("react");
const {LinearArrowsChevronLeftDot}=require("../icons/LinearArrowsChevronLeftDot.cjs");
const styles={linear:LinearArrowsChevronLeftDot};
function ChevronLeftDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronLeftDot=ChevronLeftDot;
