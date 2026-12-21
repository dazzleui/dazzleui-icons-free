const {createElement}=require("react");
const {LinearArrowsChevronRightDouble}=require("../icons/LinearArrowsChevronRightDouble.cjs");
const styles={linear:LinearArrowsChevronRightDouble};
function ChevronRightDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronRightDouble=ChevronRightDouble;
