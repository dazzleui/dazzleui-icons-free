const {createElement}=require("react");
const {LinearArrowsChevronSelectorVertical}=require("../icons/LinearArrowsChevronSelectorVertical.cjs");
const styles={linear:LinearArrowsChevronSelectorVertical};
function ChevronSelectorVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronSelectorVertical=ChevronSelectorVertical;
