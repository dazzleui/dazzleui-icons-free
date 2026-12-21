const {createElement}=require("react");
const {LinearArrowsArrowDownBigSmall}=require("../icons/LinearArrowsArrowDownBigSmall.cjs");
const styles={linear:LinearArrowsArrowDownBigSmall};
function ArrowDownBigSmall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownBigSmall=ArrowDownBigSmall;
