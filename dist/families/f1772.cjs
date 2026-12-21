const {createElement}=require("react");
const {LinearArrowsArrowNarrowCircleBrokenLeft}=require("../icons/LinearArrowsArrowNarrowCircleBrokenLeft.cjs");
const styles={linear:LinearArrowsArrowNarrowCircleBrokenLeft};
function ArrowNarrowCircleBrokenLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowCircleBrokenLeft=ArrowNarrowCircleBrokenLeft;
