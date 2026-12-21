const {createElement}=require("react");
const {LinearArrowsArrowNarrowLeft}=require("../icons/LinearArrowsArrowNarrowLeft.cjs");
const styles={linear:LinearArrowsArrowNarrowLeft};
function ArrowNarrowLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowLeft=ArrowNarrowLeft;
