const {createElement}=require("react");
const {LinearArrowsChevronRightDot}=require("../icons/LinearArrowsChevronRightDot.cjs");
const styles={linear:LinearArrowsChevronRightDot};
function ChevronRightDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronRightDot=ChevronRightDot;
