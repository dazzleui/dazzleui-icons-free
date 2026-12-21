const {createElement}=require("react");
const {LinearMapsSearchAlt}=require("../icons/LinearMapsSearchAlt.cjs");
const styles={linear:LinearMapsSearchAlt};
function SearchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SearchAlt=SearchAlt;
