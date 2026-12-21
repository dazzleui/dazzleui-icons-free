const {createElement}=require("react");
const {LinearArrowsChevronRight}=require("../icons/LinearArrowsChevronRight.cjs");
const styles={linear:LinearArrowsChevronRight};
function ChevronRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronRight=ChevronRight;
