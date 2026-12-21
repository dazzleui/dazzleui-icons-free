const {createElement}=require("react");
const {LinearFilmVideoDrum}=require("../icons/LinearFilmVideoDrum.cjs");
const styles={linear:LinearFilmVideoDrum};
function Drum({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Drum=Drum;
