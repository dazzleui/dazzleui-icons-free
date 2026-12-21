const {createElement}=require("react");
const {LinearArrowsChevronSelectorHorizontal}=require("../icons/LinearArrowsChevronSelectorHorizontal.cjs");
const styles={linear:LinearArrowsChevronSelectorHorizontal};
function ChevronSelectorHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronSelectorHorizontal=ChevronSelectorHorizontal;
