const {createElement}=require("react");
const {LinearArrowsArrowUpBigSmall}=require("../icons/LinearArrowsArrowUpBigSmall.cjs");
const styles={linear:LinearArrowsArrowUpBigSmall};
function ArrowUpBigSmall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpBigSmall=ArrowUpBigSmall;
