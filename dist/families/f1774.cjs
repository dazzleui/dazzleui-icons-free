const {createElement}=require("react");
const {LinearArrowsArrowNarrowCircleBrokenUpLeft}=require("../icons/LinearArrowsArrowNarrowCircleBrokenUpLeft.cjs");
const styles={linear:LinearArrowsArrowNarrowCircleBrokenUpLeft};
function ArrowNarrowCircleBrokenUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowCircleBrokenUpLeft=ArrowNarrowCircleBrokenUpLeft;
