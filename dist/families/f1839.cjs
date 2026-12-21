const {createElement}=require("react");
const {LinearArrowsChevronSelectorHorizontalDot}=require("../icons/LinearArrowsChevronSelectorHorizontalDot.cjs");
const styles={linear:LinearArrowsChevronSelectorHorizontalDot};
function ChevronSelectorHorizontalDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronSelectorHorizontalDot=ChevronSelectorHorizontalDot;
