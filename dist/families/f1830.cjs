const {createElement}=require("react");
const {LinearArrowsChevronDownLeft}=require("../icons/LinearArrowsChevronDownLeft.cjs");
const styles={linear:LinearArrowsChevronDownLeft};
function ChevronDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronDownLeft=ChevronDownLeft;
