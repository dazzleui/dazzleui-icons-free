const {createElement}=require("react");
const {LinearArrowsArrowNarrowCircleBrokenUpRight}=require("../icons/LinearArrowsArrowNarrowCircleBrokenUpRight.cjs");
const styles={linear:LinearArrowsArrowNarrowCircleBrokenUpRight};
function ArrowNarrowCircleBrokenUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowCircleBrokenUpRight=ArrowNarrowCircleBrokenUpRight;
