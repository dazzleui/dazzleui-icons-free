const {createElement}=require("react");
const {LinearArrowsChevronDownDouble}=require("../icons/LinearArrowsChevronDownDouble.cjs");
const styles={linear:LinearArrowsChevronDownDouble};
function ChevronDownDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronDownDouble=ChevronDownDouble;
