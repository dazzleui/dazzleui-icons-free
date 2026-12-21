const {createElement}=require("react");
const {LinearArrowsChevronUpDouble}=require("../icons/LinearArrowsChevronUpDouble.cjs");
const styles={linear:LinearArrowsChevronUpDouble};
function ChevronUpDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChevronUpDouble=ChevronUpDouble;
