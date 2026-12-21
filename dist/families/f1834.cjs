const {createElement}=require("react");
const {LinearArrowsChevronLeftDouble}=require("../icons/LinearArrowsChevronLeftDouble.cjs");
const styles={linear:LinearArrowsChevronLeftDouble};
function ChevronLeftDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronLeftDouble=ChevronLeftDouble;
