const {createElement}=require("react");
const {LinearFilmVideoRadio}=require("../icons/LinearFilmVideoRadio.cjs");
const styles={linear:LinearFilmVideoRadio};
function Radio({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Radio=Radio;
