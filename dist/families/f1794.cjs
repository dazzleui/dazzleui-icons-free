const {createElement}=require("react");
const {LinearArrowsArrowSmLeft}=require("../icons/LinearArrowsArrowSmLeft.cjs");
const styles={linear:LinearArrowsArrowSmLeft};
function ArrowSmLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSmLeft=ArrowSmLeft;
