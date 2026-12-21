const {createElement}=require("react");
const {LinearHolidaysTreeDecoratedAlt1}=require("../icons/LinearHolidaysTreeDecoratedAlt1.cjs");
const styles={linear:LinearHolidaysTreeDecoratedAlt1};
function TreeDecoratedAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TreeDecoratedAlt1=TreeDecoratedAlt1;
