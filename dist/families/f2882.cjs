const {createElement}=require("react");
const {LinearHolidaysTreeDecoratedAlt}=require("../icons/LinearHolidaysTreeDecoratedAlt.cjs");
const styles={linear:LinearHolidaysTreeDecoratedAlt};
function TreeDecoratedAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TreeDecoratedAlt=TreeDecoratedAlt;
