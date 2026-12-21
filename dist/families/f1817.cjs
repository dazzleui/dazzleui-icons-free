const {createElement}=require("react");
const {LinearArrowsArrowUpWideShort}=require("../icons/LinearArrowsArrowUpWideShort.cjs");
const styles={linear:LinearArrowsArrowUpWideShort};
function ArrowUpWideShort({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpWideShort=ArrowUpWideShort;
