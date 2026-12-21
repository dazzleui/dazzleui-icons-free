const {createElement}=require("react");
const {LinearArrowsChevronDownRight}=require("../icons/LinearArrowsChevronDownRight.cjs");
const styles={linear:LinearArrowsChevronDownRight};
function ChevronDownRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronDownRight=ChevronDownRight;
