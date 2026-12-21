const {createElement}=require("react");
const {LinearArrowsArrowDownWideShort}=require("../icons/LinearArrowsArrowDownWideShort.cjs");
const styles={linear:LinearArrowsArrowDownWideShort};
function ArrowDownWideShort({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownWideShort=ArrowDownWideShort;
